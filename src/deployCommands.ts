import { REST, Routes, SlashCommandBuilder, PermissionFlagsBits, ChannelType } from 'discord.js';
import { config } from './config.js';

const commands = [

  new SlashCommandBuilder()
    .setName('setup')
    .setDescription('Configure B4 Redeemer for this server')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addChannelOption(option => option.setName('ticket_category').setDescription('Category for new support tickets').addChannelTypes(ChannelType.GuildCategory))
    .addRoleOption(option => option.setName('support_role').setDescription('Support staff role'))
    .addChannelOption(option => option.setName('ticket_logs').setDescription('Ticket close log channel').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement))
    .addChannelOption(option => option.setName('beta_applications').setDescription('Private beta application inbox').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement))
    .addChannelOption(option => option.setName('transactions_log').setDescription('SellAuth purchase log channel').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement))
    .addChannelOption(option => option.setName('stock_alerts').setDescription('Stock alert channel').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement))
    .addChannelOption(option => option.setName('disputes_log').setDescription('Payment dispute log channel').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement))
    .addRoleOption(option => option.setName('buyer_role').setDescription('Customer role assigned after verification'))
    .addRoleOption(option => option.setName('vip_role').setDescription('Optional VIP buyer role'))
    .addRoleOption(option => option.setName('stock_alert_role').setDescription('Optional role pinged for low stock'))
    .addChannelOption(option => option.setName('swear_farm_channel').setDescription('Channel used by the Swear Farm feature').addChannelTypes(ChannelType.GuildText)),

  new SlashCommandBuilder()
    .setName('advertisement')
    .setDescription('Open the B4 product advertisement dashboard')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  new SlashCommandBuilder()
    .setName('dashboard')
    .setDescription('Post the B4 Redeemer beta tester application dashboard')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  new SlashCommandBuilder()
    .setName('redeem-panel')
    .setDescription('Post the buyer role redemption panel in this channel'),
  new SlashCommandBuilder()
    .setName('order')
    .setDescription('Manage customer orders')
    .addSubcommand(subcommand =>
      subcommand
        .setName('search')
        .setDescription('Search for an order')
        .addStringOption(option =>
          option
            .setName('query')
            .setDescription('Order ID')
            .setRequired(true)
        )
    ),

  new SlashCommandBuilder()
    .setName('product')
    .setDescription('Manage store products')
    .addSubcommand(subcommand =>
      subcommand
        .setName('list')
        .setDescription('List available products')
    ),

  new SlashCommandBuilder()
    .setName('stock')
    .setDescription('Manage product stock')
    .addSubcommand(subcommand =>
      subcommand
        .setName('check')
        .setDescription('Check product stock')
        .addStringOption(option =>
          option
            .setName('product_id')
            .setDescription('SellAuth product ID')
            .setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('restock')
        .setDescription('Add license keys/serials to a SellAuth product')
        .addStringOption(option =>
          option
            .setName('product_id')
            .setDescription('SellAuth product ID')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('variant_id')
            .setDescription('SellAuth variant ID for the deliverables')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('serials')
            .setDescription('Paste keys separated by new lines or commas (max 100)')
            .setRequired(true)
            .setMaxLength(4000)
        )
    ),

  new SlashCommandBuilder()
    .setName('role')
    .setDescription('Manage customer roles')
    .addSubcommand(subcommand =>
      subcommand
        .setName('verify')
        .setDescription('Verify a customer')
        .addStringOption(option =>
          option
            .setName('query')
            .setDescription('SellAuth order ID')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('email')
            .setDescription('Email address used for the purchase')
            .setRequired(true)
        )
    ),

  new SlashCommandBuilder()
    .setName('invoice')
    .setDescription('Manage invoices')
    .addSubcommand(subcommand =>
      subcommand
        .setName('pdf')
        .setDescription('Generate a PDF invoice')
        .addStringOption(option =>
          option
            .setName('order_id')
            .setDescription('Order ID')
            .setRequired(true)
        )
    ),

  new SlashCommandBuilder()
    .setName('giveaway')
    .setDescription('Start a giveaway')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addStringOption(option =>
      option.setName('prize').setDescription('What the winner receives').setRequired(true).setMaxLength(100)
    )
    .addStringOption(option =>
      option.setName('type').setDescription('Giveaway type').setRequired(true)
        .addChoices(
          { name: 'Buyer giveaway (SellAuth key)', value: 'buyer' },
          { name: 'Other giveaway', value: 'other' }
        )
    )
    .addIntegerOption(option =>
      option.setName('winners').setDescription('Number of winners').setRequired(true).setMinValue(1).setMaxValue(20)
    )
    .addIntegerOption(option =>
      option.setName('duration').setDescription('Duration in minutes').setRequired(true).setMinValue(1).setMaxValue(10080)
    )
    .addStringOption(option =>
      option.setName('product_id').setDescription('SellAuth product ID (required for buyer giveaways)').setRequired(false)
    )
    .addStringOption(option =>
      option.setName('variant_id').setDescription('SellAuth variant ID (required for buyer giveaways)').setRequired(false)
    ),

  new SlashCommandBuilder()
    .setName('keygen')
    .setDescription('Generate license keys')
    .addSubcommand(subcommand =>
      subcommand
        .setName('generate')
        .setDescription('Generate license keys for a product')
        .addStringOption(option =>
          option
            .setName('product_id')
            .setDescription('SellAuth product ID to add the keys to')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('variant_id')
            .setDescription('SellAuth variant ID to add the keys to')
            .setRequired(true)
        )
        .addIntegerOption(option =>
          option
            .setName('amount')
            .setDescription('Number of keys to generate')
            .setRequired(true)
            .setMinValue(1)
            .setMaxValue(100)
        )
    ),

  new SlashCommandBuilder()
    .setName('redeem')
    .setDescription('Redeem a B4 Mods license key for your customer role')
    .addStringOption(option =>
      option
        .setName('key')
        .setDescription('Your B4 Mods license key')
        .setRequired(true)
        .setMaxLength(100)
    ),

  new SlashCommandBuilder()
    .setName('analytics')
    .setDescription('View store analytics')
    .addSubcommand(subcommand =>
      subcommand
        .setName('today')
        .setDescription("View today's revenue")
    ),

  new SlashCommandBuilder()
    .setName('customer')
    .setDescription('Manage customers')
    .addSubcommand(subcommand =>
      subcommand
        .setName('lookup')
        .setDescription('Look up a customer')
        .addStringOption(option =>
          option
            .setName('query')
            .setDescription('Customer ID or email')
            .setRequired(true)
        )
    ),

  new SlashCommandBuilder()
    .setName('coupon')
    .setDescription('Manage discount coupons')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addSubcommand(subcommand =>
      subcommand
        .setName('list')
        .setDescription('List available coupons')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('create')
        .setDescription('Create a discount coupon (administrators only)')
        .addStringOption(option =>
          option
            .setName('code')
            .setDescription('Coupon code customers will enter')
            .setRequired(true)
            .setMinLength(3)
            .setMaxLength(32)
        )
        .addNumberOption(option =>
          option
            .setName('discount')
            .setDescription('Discount value (percentage or fixed amount)')
            .setRequired(true)
            .setMinValue(0.01)
        )
        .addStringOption(option =>
          option
            .setName('type')
            .setDescription('Discount type')
            .setRequired(true)
            .addChoices(
              { name: 'Percentage', value: 'percentage' },
              { name: 'Fixed amount', value: 'fixed' }
            )
        )
    ),

  new SlashCommandBuilder()
    .setName('security')
    .setDescription('View security information')
    .addSubcommand(subcommand =>
      subcommand
        .setName('status')
        .setDescription('View security status')
    ),

  new SlashCommandBuilder()
    .setName('system')
    .setDescription('Manage bot system')
    .addSubcommand(subcommand =>
      subcommand
        .setName('status')
        .setDescription('View system status')
    ),

  new SlashCommandBuilder()
    .setName('ticket-panel')
    .setDescription('Post the support ticket creation panel'),

  new SlashCommandBuilder()
    .setName('ticket')
    .setDescription('Manage support tickets')
    .addSubcommand(subcommand =>
      subcommand
        .setName('export')
        .setDescription('Export a ticket transcript')
        .addStringOption(option =>
          option
            .setName('ticket_id')
            .setDescription('Ticket ID')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('format')
            .setDescription('Transcript format')
            .setRequired(false)
            .addChoices(
              { name: 'JSON', value: 'json' },
              { name: 'Text', value: 'txt' }
            )
        )
        .addBooleanOption(option =>
          option
            .setName('include_attachments')
            .setDescription('Include attachment metadata')
            .setRequired(false)
        )
    ),

  new SlashCommandBuilder()
    .setName('vouch')
    .setDescription('Manage customer reviews')
    .addSubcommand(subcommand =>
      subcommand
        .setName('create')
        .setDescription('Create a customer review')
        .addStringOption(option =>
          option
            .setName('message')
            .setDescription('Review message')
            .setRequired(true)
        )
    ),

  new SlashCommandBuilder()
    .setName('crypto')
    .setDescription('Manage cryptocurrency payments')
    .addSubcommand(subcommand =>
      subcommand
        .setName('status')
        .setDescription('Check cryptocurrency payment status')
    ),

  new SlashCommandBuilder()
    .setName('notify')
    .setDescription('Manage notifications')
    .addSubcommand(subcommand =>
      subcommand
        .setName('toggle-dms')
        .setDescription('Toggle purchase notification settings')
    ),

  new SlashCommandBuilder()
    .setName('flashsale')
    .setDescription('Manage flash sales')
    .addSubcommand(subcommand =>
      subcommand
        .setName('status')
        .setDescription('Check current flash sale status')
    ),

  new SlashCommandBuilder()
    .setName('dispute')
    .setDescription('Manage payment disputes')
    .addSubcommand(subcommand =>
      subcommand
        .setName('lookup')
        .setDescription('Look up a dispute')
        .addStringOption(option =>
          option
            .setName('id')
            .setDescription('Dispute ID')
            .setRequired(true)
        )
    ),

  new SlashCommandBuilder()
    .setName('swearfarm')
    .setDescription('Manage the server Swear Farm and leaderboard')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addStringOption(option =>
      option
        .setName('action')
        .setDescription('Start, stop, or view the leaderboard')
        .setRequired(false)
        .addChoices(
          { name: 'Start farm', value: 'start' },
          { name: 'Stop farm', value: 'stop' },
          { name: 'View leaderboard', value: 'leaderboard' }
        )
    )
    .addIntegerOption(option =>
      option
        .setName('repeat')
        .setDescription('Number of TF repetitions per post (1-500); updates live')
        .setRequired(false)
        .setMinValue(1)
        .setMaxValue(500)
    )
    .addIntegerOption(option =>
      option
        .setName('goal')
        .setDescription('Set the shared server goal')
        .setRequired(false)
        .setMinValue(1)
        .setMaxValue(1000000000)
    ),

  new SlashCommandBuilder()
    .setName('echo')
    .setDescription('Make the bot repeat a message')
    .addStringOption(option =>
      option
        .setName('message')
        .setDescription('The message the bot should send')
        .setRequired(true)
        .setMaxLength(2000)
    ),

  new SlashCommandBuilder()
    .setName('fun')
    .setDescription('Random fun commands')
    .addSubcommand(subcommand =>
      subcommand
        .setName('coinflip')
        .setDescription('Flip a coin')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('joke')
        .setDescription('Get a random joke')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('8ball')
        .setDescription('Ask the magic 8-ball a question')
        .addStringOption(option =>
          option
            .setName('question')
            .setDescription('Your question for the 8-ball')
            .setRequired(true)
            .setMaxLength(200)
        )
    ),

  new SlashCommandBuilder()
    .setName('affiliate')
    .setDescription('Manage affiliate information')
    .addSubcommand(subcommand =>
      subcommand
        .setName('status')
        .setDescription('View affiliate status')
    ),
];

export async function registerCommands(): Promise<void> {
  if (!config.discord.token || !config.discord.clientId) {
    throw new Error('DISCORD_BOT_TOKEN and DISCORD_CLIENT_ID are required in environment variables.');
  }

  const rest = new REST({ version: '10', timeout: 120_000, retries: 3 }).setToken(config.discord.token);

  console.log(`Registering ${commands.length} global SellAuth slash commands...`);
  await rest.put(
    Routes.applicationCommands(config.discord.clientId),
    { body: commands.map(command => command.toJSON()) },
  );
  console.log('Successfully registered global slash commands.');
}
